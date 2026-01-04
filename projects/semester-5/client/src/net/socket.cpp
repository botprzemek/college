#include "../../include/net/socket.h"

Socket::Socket(SocketType socket_type) : _descriptor(::socket(AF_INET, socket_type, SOCKET_PROTOCOL))
{
  if (_descriptor == SOCKET_ERROR)
  {
    throw std::runtime_error("Failed to create socket");
  }
}

Socket::~Socket()
{
  if (_descriptor != SOCKET_ERROR)
  {
    close(_descriptor);
  }
}