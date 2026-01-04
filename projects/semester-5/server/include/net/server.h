#include <netinet/in.h>
#include <stdio.h>
#include <stdlib.h>
#include <sys/socket.h>
#include <unistd.h>
#include <fcntl.h>
#include <string>
#include <vector>
#include <thread>

#include "./socket.h"

class Server
{
public:
  Server(int port) : _socket(TCP)
  {
    listen(port);
  };

private:
  Socket _socket;
  struct sockaddr_in _host_address;

  void handle_connections(int socket);
  void listen(int port);
};