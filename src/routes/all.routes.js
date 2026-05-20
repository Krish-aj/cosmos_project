import path from 'node:path'
import { Router } from 'express'
const router=Router();


router.get('/',(req,res)=>{
    res.sendFile(path.resolve('./public/dashboard.html'))
})

router.get('/chat.html', (req, res) => {
    res.sendFile(path.resolve('./public/chat.html'))
})

export default router
