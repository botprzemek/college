#include "../../include/net/client.h"

TCPClient::TCPClient() : Client(TCP) {}

int TCPClient::connect(std::string &host, int port)
{
  _server_address.sin_family = AF_INET;
  _server_address.sin_port = htons(port);

  const int check_address = inet_pton(AF_INET, host.data(), &_server_address.sin_addr);

  if (check_address <= 0)
  {
    throw std::runtime_error("\nAddress is unreachable\n");
  }

  const int status = ::connect(
      _socket.get(),
      reinterpret_cast<struct sockaddr *>(&_server_address),
      sizeof(_server_address));

  if (status < 0)
  {
    throw std::runtime_error("\nFailed to connect\n");
  }

  ping();

  return status;
}

void TCPClient::send(const std::string &message)
{
  ::write(_socket.get(), message.c_str(), message.size() + 1);
};

std::string TCPClient::recieve()
{
  std::vector<char> buffer(MESSAGE_SIZE);

  ssize_t read_size = ::read(_socket.get(), buffer.data(), buffer.size());

  if (read_size <= 0)
  {
    throw std::runtime_error("\nFailed to recieve message\n");
  }

  return std::string(buffer.data(), read_size);
};

void TCPClient::ping()
{
  std::string response = recieve();

  if (response.empty())
  {
    return;
  }

  printf("| 0x00 | %-15.*s |\n", (int)response.size(), response.c_str());

  std::string message = "pong";
  send(message);
}