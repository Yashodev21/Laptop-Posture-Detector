const videoElement = document.getElementById("video");
const canvasElement = document.getElementById("canvas");
const canvasCtx = canvasElement.getContext("2d");
const distanceText = document.getElementById("distance");
const postureText = document.getElementById("posture");
const alertBox = document.getElementById("alertBox");
function calculateDistance(faceWidth){
let distance = (500 / faceWidth) * 10;
return Math.round(distance);
}
function onResults(results){
canvasCtx.save();
canvasCtx.clearRect(0,0,canvasElement.width,canvasElement.height);
if(results.multiFaceLandmarks){
for(const landmarks of results.multiFaceLandmarks){
let leftEye = landmarks[33];
let rightEye = landmarks[263];
let faceWidth = Math.abs(leftEye.x - rightEye.x);
let distance = calculateDistance(faceWidth);
distanceText.innerText = distance + " cm";
if(distance < 40){
alertBox.innerText = "⚠ Too close to screen";
}else{
alertBox.innerText = "Good distance";
}
let nose = landmarks[1];
if(nose.y > 0.6){
postureText.innerText = "Bad posture";
}else{
postureText.innerText = "Good posture";
}
}
}
canvasCtx.restore();
}
const faceMesh = new FaceMesh({
locateFile: (file)=>{
return `https://cdn.jsdelivr.net/npm/@mediapipe/face_mesh/${file}`;
}
});
faceMesh.setOptions({
maxNumFaces:1,
refineLandmarks:true,
minDetectionConfidence:0.5,
minTrackingConfidence:0.5
});
faceMesh.onResults(onResults);
const camera = new Camera(videoElement,{
onFrame: async ()=>{
await faceMesh.send({image: videoElement});
},
width:480,
height:360
});
camera.start();