
class ComplexNumber {
    constructor(real, imaginary) {
        this.R = real
        this.I = imaginary
    }

    sqrt(){
        const real = this.R
        const imag = this.I

        //a**2 - b**2 = real
        //2*a*b = imag
        const magnitude = Math.sqrt(real**2 + imag**2)
        const a = Math.sqrt((real + magnitude) / 2)
        const b = imag / (2 * a)

        // first root (principal)
        const root1 = new ComplexNumber(a, b)

        // second root (the negative of the first)
        const root2 = new ComplexNumber(-a, -b)

        return [root1, root2]
    }
}

function createRoot(offset, scale) {
    let swap = true
    let prevY = 0
    return (x,y,cxt=null)=>{
        const input = {x:(x-offset.x)/scale, y:(y-offset.y)/scale}
        const n = new ComplexNumber(input.x, input.y)
        const roots = n.sqrt()
        if (input.y>0!==prevY>0 && input.x<0) {
            console.log('swap')
            swap = !swap
        }
        prevY = input.y
        if (cxt) roots.forEach(root=>cxt.fillRect(root.R*scale+offset.x, root.I*scale+offset.y, 10, 10))
        if (swap) {
            return [roots[1], roots[0]].map(root=>{return[root.R*scale+offset.x, root.I*scale+offset.y]})
        } else {
            return roots.map(root=>{return[root.R*scale+offset.x, root.I*scale+offset.y]})
        }
    }
}

const canvas = document.getElementById('canvas')
const centerOffset = {x:canvas.width/2, y:canvas.height/2}
const otherOffset = {x:canvas.width/4, y:canvas.height/4}
const centerRoot = createRoot(centerOffset, 300)
const offsetRoot = createRoot(otherOffset, 50)

canvas.addEventListener('mousemove',e=>{
    const x = e.offsetX
    const y = e.offsetY
    const cxt = canvas.getContext('2d')
    cxt.clearRect(0, 0, canvas.width, canvas.height)
    cxt.fillStyle = 'red'
    cxt.fillRect(x, y, 10, 10)

    //console.log(`x:${x}, y:${y}`, `scaled: x:${(x-offset.x)/scale}, y:${(y-offset.y)/scale}`)
    cxt.fillRect(...centerRoot(x,y,cxt)[0],20,20)

    cxt.fillStyle = 'blue'
    cxt.fillRect(centerOffset.x, centerOffset.y, 10, 10)
    //cxt.fillRect(otherOffset.x, otherOffset.y, 10, 10)
})
