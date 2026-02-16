    const Imagekit = require("@imagekit/nodejs");

    const client = new Imagekit({
        privateKey:"private_O/0UYIvg4AlbTAc49MTTY4rFErM="
    })


    async function uploadFile(buffer){

        const result = await client.files.upload({
            file: buffer.toString("base64"),
            fileName: 'image.jpg'
        })

        return result;
    }

   module.exports= uploadFile;