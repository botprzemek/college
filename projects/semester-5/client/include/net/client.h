#include <arpa/inet.h>
#include <stdio.h>
#include <sys/socket.h>
#include <unistd.h>
#include <string>
#include <vector>

#include "./socket.h"

#define MESSAGE_SIZE 1024

class Client
{
public:
  virtual void send(const std::string &message) = 0;
  virtual std::string recieve() = 0;

protected:
  Client(SocketType socket_type) : _socket(socket_type) {};

  Socket _socket;
  struct sockaddr_in _server_address;
};

class TCPClient : public Client
{
public:
  TCPClient();

  int connect(std::string &host, int port);

  void send(const std::string &message) override;
  std::string recieve() override;

  void ping();
};

class UDPClient : public Client
{
public:
  UDPClient();

  void send(const std::string &message) override;
  std::string recieve() override;
};