#include <arpa/inet.h>
#include <netinet/in.h>
#include <sys/socket.h>
#include <unistd.h>

#include <cstring>
#include <iostream>
#include <string>
#include <thread>

static int SERVER_PORT = 9000;
static int BUFFER_SIZE = 1024;

void handle_client(int sockfd,
                   sockaddr_in client_addr,
                   std::string message)
{
  char client_ip[INET_ADDRSTRLEN];
  inet_ntop(AF_INET, &client_addr.sin_addr, client_ip, sizeof(client_ip));

  std::cout << "[Worker] From "
            << client_ip << ":" << ntohs(client_addr.sin_port)
            << " -> " << message << std::endl;

  // Example processing
  std::string response = "Echo: " + message;

  sendto(sockfd,
         response.c_str(),
         response.size(),
         0,
         reinterpret_cast<sockaddr *>(&client_addr),
         sizeof(client_addr));
}

int main()
{
  int sockfd = socket(AF_INET, SOCK_DGRAM, 0);
  if (sockfd < 0)
  {
    perror("socket");
    return 1;
  }

  sockaddr_in server_addr;
  server_addr.sin_family = AF_INET;
  server_addr.sin_addr.s_addr = INADDR_ANY;
  server_addr.sin_port = htons(SERVER_PORT);

  if (bind(sockfd,
           reinterpret_cast<sockaddr *>(&server_addr),
           sizeof(server_addr)) < 0)
  {
    perror("bind");
    close(sockfd);
    return 1;
  }

  std::cout << "UDP server listening on port " << SERVER_PORT << std::endl;

  while (true)
  {
    char buffer[BUFFER_SIZE];
    sockaddr_in client_addr;
    socklen_t client_len = sizeof(client_addr);

    ssize_t bytes = recvfrom(sockfd,
                             buffer,
                             BUFFER_SIZE - 1,
                             0,
                             reinterpret_cast<sockaddr *>(&client_addr),
                             &client_len);
    if (bytes < 0)
    {
      perror("recvfrom");
      continue;
    }

    buffer[bytes] = '\0';
    std::string message(buffer);

    // Dispatch worker thread
    std::thread(handle_client,
                sockfd,
                client_addr,
                message)
        .detach();
  }

  close(sockfd);
  return 0;
}