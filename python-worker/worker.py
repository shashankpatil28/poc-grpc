import grpc
from concurrent import futures
import time

# Import the generated classes
import processing_pb2
import processing_pb2_grpc

# 1. Implement the Service logic
class ProcessingService(processing_pb2_grpc.ProcessorServicer):
    
    def ProcessImage(self, request, context):
        print(f"[Python Worker] Received request for: {request.image_url} at {request.resolution}")
        
        # Simulate heavy work (AI/ML processing)
        time.sleep(2) 
        
        # Create the response object
        response = processing_pb2.ImageResponse(
            success=True,
            message="Image processed and upscaled successfully.",
            processing_time_ms=2000
        )
        return response

# 2. Start the gRPC Server
def serve():
    server = grpc.server(futures.ThreadPoolExecutor(max_workers=10))
    
    # Register our service class to the server
    processing_pb2_grpc.add_ProcessorServicer_to_server(ProcessingService(), server)
    
    # Listen on port 50051
    server.add_insecure_port('[::]:50051')
    print("[Python Worker] Server started on port 50051...")
    server.start()
    server.wait_for_termination()

if __name__ == '__main__':
    serve()