const express = require("express");
const multer = require("multer");
const cors = require("cors")
const uploadFile = require("./services/storage.service")
const postModel = require("./models/post.model")


const app = express();
app.use(cors());
app.use(express.json({ limit: '10mb' }));

const upload = multer({storage:multer.memoryStorage()});

// app.post("/create-post",upload.single("image"), async (req,res)=>{
//     console.log(req.body);
//     console.log(req.file)
//     const result =await uploadFile(req.file.buffer);

//     const post = await postModel.create({
//         image:result.url,
//         caption:req.body.caption
//     })

//     return res.status(201).json({
//         message:"Post Create Successfully",
//         post
//     })
// })

app.post("/create-post", upload.single("image"), async (req, res) => {
  try {
    let imageUrl = "";

    if (req.file) {
      // Mobile Multipart Upload
      imageUrl = await uploadFile(req.file.buffer);
    } else if (req.body.image) {
      // Web Base64 Upload
      const base64Data = req.body.image;
      const buffer = Buffer.from(base64Data, "base64");
      imageUrl = await uploadFile(buffer);
    } else {
      return res.status(400).json({ message: "No image provided" });
    }

    const post = await postModel.create({
      image: imageUrl.url, // uploadFile থেকে url আসে
      caption: req.body.caption,
    });

    return res.status(201).json({
      message: "Post Created Successfully",
      post,
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server Error", error: err.message });
  }
});


app.get("/post",async (req,res)=>{
    const note = await postModel.find();

    res.status(200).json({
        message:"note fetch successfully",
        note
    })
})


app.delete("/post-delete/:id",async(req,res)=>{

  const id = req.params.id;

  await postModel.findByIdAndDelete({
    _id:id
  })

  res.status(200).json({
    message:"data delete successfully"
  })

})

app.patch("/post-update/:id",async(req,res)=>{
  const id = req.params.id;
  const title = req.body.caption;

  await postModel.findByIdAndUpdate({_id:id},{
    caption:title
  })

  res.status(200).json({
    message:"data update successfully"
  })

})


module.exports = app;