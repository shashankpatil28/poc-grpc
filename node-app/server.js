const grpc = require('@grpc/grpc-js');
const protoLoader = require('@grpc/proto-loader');

const path = require('path');

const express = require('express');

const app = express();
app.use(express.json());

// --- gRPC Client Setup ---
const PROTO_PATH = path.join(__dirname, '../protos/processing.proto');
const packageDefinition = protoLoader.loadSync(PROTO_PATH, {
    keepCase: true,
    longs: String,
    enums: String,
    defaults: true,
    oneofs: true
});

const processingProto = grpc.loadPackageDefinition(packageDefinition).image_processing;

// 2. Create the Client Instance
// Connect to the Python server on localhost:50051
const client = new processingProto.Processor(
    'localhost:50051',
    grpc.credentials.createInsecure()
);

// POST Endpoint: This is what your Frontend/Postman calls
app.post('/api/process', async (req, res) => {
    // 1. Get data from the HTTP Request
    const { image, quality } = req.body;

    if (!image || !quality) {
        return res.status(400).json({ error: "Missing 'image' or 'quality' in request body" });
    }

    console.log(`[Node Gateway] Received HTTP request. Forwarding to Python...`);

    // 2. Map HTTP data to gRPC Message Structure
    const grpcRequest = {
        image_url: image,
        resolution: quality
    };

    // 3. Make the gRPC Call to Python
    client.ProcessImage(grpcRequest, (error, response) => {
        if (error) {
            console.error("gRPC Error:", error);
            return res.status(500).json({ error: "Internal Microservice Error" });
        }

        // 4. Return the gRPC response back to the HTTP Client
        console.log(`[Node Gateway] Received result from Python. Sending to User.`);
        

        return res.json({
            status: "Complete",
            data: response
        });
    });
});

// Start the Express Server
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`[Node Gateway] REST API running at http://localhost:${PORT}`);
});