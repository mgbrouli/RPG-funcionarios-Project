const canvas = document.querySelector("#canvas")
const ctx = canvas.getContext("2d");


ctx.fillStyle= "red";
ctx.fillRect(20, 50, 80, 150)

ctx.fillStyle = "red"
ctx.moveTo(0, 20)
ctx.lineTo(500, 400)
ctx.stroke()



ctx.arc(160, 100, 50, 0, 2*Math.PI)
ctx.lineWidth = 10
ctx.stroke()