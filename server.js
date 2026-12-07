const http=require("http");
const fs=require("fs");
const path=require("path");

const PORT=Number(process.env.PORT)||3000;
const ROOT=path.resolve(__dirname);
const TYPES={".html":"text/html; charset=utf-8",".css":"text/css; charset=utf-8",".js":"text/javascript; charset=utf-8",".json":"application/json; charset=utf-8",".svg":"image/svg+xml",".png":"image/png",".jpg":"image/jpeg",".jpeg":"image/jpeg",".webp":"image/webp",".mp4":"video/mp4",".webm":"video/webm",".ico":"image/x-icon"};

const server=http.createServer((req,res)=>{
  if(req.method!=="GET"&&req.method!=="HEAD"){
    res.writeHead(405,{"Content-Type":"text/plain; charset=utf-8","Allow":"GET, HEAD"});res.end("Method not allowed");return;
  }
  let pathname;
  try{pathname=decodeURIComponent(new URL(req.url,"http://localhost").pathname);}catch{
    res.writeHead(400,{"Content-Type":"text/plain; charset=utf-8"});res.end("Bad request");return;
  }
  if(pathname==="/")pathname="/index.html";
  const file=path.resolve(ROOT,"."+pathname);
  if(file!==ROOT&&!file.startsWith(ROOT+path.sep)){
    res.writeHead(403,{"Content-Type":"text/plain; charset=utf-8"});res.end("Forbidden");return;
  }
  fs.stat(file,(error,info)=>{
    if(error||!info.isFile()){res.writeHead(404,{"Content-Type":"text/plain; charset=utf-8"});res.end("Page not found");return;}
    const headers={"Content-Type":TYPES[path.extname(file).toLowerCase()]||"application/octet-stream","X-Content-Type-Options":"nosniff","Referrer-Policy":"strict-origin-when-cross-origin","Cache-Control":"no-cache"};
    res.writeHead(200,headers);
    if(req.method==="HEAD"){res.end();return;}
    const stream=fs.createReadStream(file);
    stream.on("error",()=>{if(!res.headersSent)res.writeHead(500);res.end("Server error");});
    stream.pipe(res);
  });
});
server.listen(PORT,()=>console.log("Rasa Technologies is running at http://localhost:"+PORT));
