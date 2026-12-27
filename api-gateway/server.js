const express=require('express')
const {createProxyMiddleware}=require('http-proxy-middleware')
const app=express();
app.use(
    createProxyMiddleware({
        target:'http://localhost:5001',
        changeOrigin:true,
        pathRewrite:(path)=>'/orders'+path
    })
);
app.use(createProxyMiddleware({
    target:'http://localhost:5002',
    changeOrigin:true,
    pathRewrite:(path)=>'/emails'+path
}))
app.listen(8000,()=>{
    console.log("API Gateway is running in port 8000")
})