const express=require("express");
const multer=require("multer");
const OpenAI=require("openai");
const path=require("path");
const app=express();
const upload=multer({storage:multer.memoryStorage(),limits:{fileSize:100*1024*1024}});
const openai=new OpenAI({apiKey:process.env.OPENAI_API_KEY});
app.use(express.json({limit:"10mb"}));
app.use(express.static(path.join(__dirname,"public")));

app.post("/api/transcribe",upload.single("file"),async(req,res)=>{
 try{
  if(!req.file) return res.status(400).json({error:"No file uploaded"});
  if(req.file.size>25*1024*1024) return res.status(400).json({error:"This hosted version accepts up to 25 MB per audio request. Compress or split larger audio before uploading."});
  const file=new File([req.file.buffer],req.file.originalname,{type:req.file.mimetype});
  const r=await openai.audio.transcriptions.create({file,model:"gpt-4o-mini-transcribe"});
  res.json({text:r.text});
 }catch(e){res.status(500).json({error:e?.error?.message||e.message||"Transcription failed"})}
});

app.post("/api/image",upload.single("file"),async(req,res)=>{
 try{
  if(!req.file)return res.status(400).json({error:"No image uploaded"});
  const data=`data:${req.file.mimetype};base64,${req.file.buffer.toString("base64")}`;
  const r=await openai.chat.completions.create({model:"gpt-4.1-mini",messages:[{role:"user",content:[{type:"text",text:"Transcribe all visible handwritten and printed text accurately. Preserve headings, bullets, numbering and line breaks. Return only the transcription."},{type:"image_url",image_url:{url:data,detail:"high"}}]}]});
  res.json({text:r.choices[0].message.content||""});
 }catch(e){res.status(500).json({error:e?.error?.message||e.message||"Image transcription failed"})}
});

app.post("/api/compare",async(req,res)=>{
 try{
  const docs=req.body.documents||[];
  const formatted=docs.map((d,i)=>`DOCUMENT ${i+1}: ${d.name}\n---\n${d.text}\n---`).join("\n\n");
  const prompt=`Perform an advanced but concise comparison of all documents. Judge how well each is written or how useful the notes are, not text similarity. For EACH document give: score /100, one-sentence verdict, exactly 3 concrete strengths, exactly 3 concrete weaknesses or missing pieces, and exactly 2 high-impact improvements. Refer to actual content. Then give: overall ranking, best coverage, best detail/examples, best organization/clarity, best study/writing usefulness, one unique contribution from each document, and Top 5 items for an ideal combined version. Do not reward length alone. Flag questionable facts as needing verification rather than inventing corrections.\n\n${formatted}`;
  const r=await openai.chat.completions.create({model:"gpt-4.1-mini",messages:[{role:"system",content:"You are a careful, concise writing and study-notes evaluator."},{role:"user",content:prompt}]});
  res.json({text:r.choices[0].message.content||""});
 }catch(e){res.status(500).json({error:e?.error?.message||e.message||"Comparison failed"})}
});
app.listen(process.env.PORT||3000,()=>console.log("Notes Studio running"));
