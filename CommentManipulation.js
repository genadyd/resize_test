class CommentManipulation{

    constructor() {
        this.commentsBoxes = document.querySelectorAll('.comment_rect')
    }



     pointersActivation(){
        this.commentsBoxes.forEach((commentBox)=>{
            commentBox.addEventListener('click', () =>{
                const pointerBox = commentBox.querySelector('.resize_pointers_box')

                if (pointerBox.classList.contains('active') /*||*/
                    /*!e.target.classList.contains('resize_point')*/){
                    pointerBox.classList.remove('active')
                } else {
                    this.commentsBoxes.forEach((commentBox) => {
                       const activeElement = commentBox.querySelector('.resize_pointers_box.active')
                        if(activeElement){
                            activeElement.classList.remove('active')
                        }
                    })
                    pointerBox.classList.add('active')
                    this.pointersManipulation(pointerBox)
                }
            })
        })

     }
    pointersDeActivation(){
        document.addEventListener('click', (e) =>{
           if(e.target.classList.contains('comment_rect') ||
               e.target.classList.contains('comment_textarea') ||
               e.target.classList.contains('resize_point')){
               return;
           }
            this.commentsBoxes.forEach((commentBox)=>{
                const pointerBox = commentBox.querySelector('.resize_pointers_box')
                pointerBox.classList.remove('active')
            })
        })
    }

    pointersManipulation(pointersBox){
        const commentBox = pointersBox.closest('.comment_rect')
        const resizePoints = pointersBox.querySelectorAll('.resize_point ')

        const infoBox = pointersBox.closest('.page_wrapper').querySelector('.info')
        let isResizing = false

        resizePoints.forEach((point) => {
            point.addEventListener('mousedown', ()=>{
                isResizing = true
            })

            point.addEventListener('mousemove', (e) => {
                if(!isResizing){
                    return
                }
                const clientY = infoBox.querySelector('.clientY span')
                const clientX = infoBox.querySelector('.clientX span')
                const commentOffsetY = infoBox.querySelector('.comment_offsetY span')
                const commentOffsetX = infoBox.querySelector('.comment_offsetX span')
                const commentRectY = infoBox.querySelector('.comment_rectY span')
                const commentRectX = infoBox.querySelector('.comment_rectX span')
                const offsetH = infoBox.querySelector('.offsetH span')
                const offsetW = infoBox.querySelector('.offsetW span')
                const rect = commentBox.getBoundingClientRect()

                clientY.textContent = e.clientY
                clientX.textContent = e.clientX
                commentOffsetY.textContent = commentBox.offsetTop
                commentOffsetX.textContent = commentBox.offsetLeft
                commentRectY.textContent = rect.y + window.scrollY
                commentRectX.textContent = rect.x + window.scrollX
                offsetH.textContent = commentBox.offsetHeight
                offsetW.textContent = commentBox.offsetWidth

                if(e.target.classList.contains('right')){
                    const mouseOffset = (e.clientX - rect.right)
                    console.log('Rect-right:' +rect.right)
                    console.log(e.clientX)
                    console.log(mouseOffset)
                    const newElemWidth = commentBox.offsetWidth + (mouseOffset+5)
                    console.log(newElemWidth)


                    commentBox.style.width =  newElemWidth +'px'
                }

            })

            document.addEventListener('mouseup', () => {
                isResizing = false
            })
        })
    }

}

export default CommentManipulation