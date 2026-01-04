#include "../../include/net/server.h"

void Server::handle_connections(int socket)
{
  const std::string hello = "ping";
  write(socket, hello.c_str(), hello.size() + 1);

  int flags = fcntl(socket, F_GETFL, 0);
  fcntl(socket, F_SETFL, flags & ~O_NONBLOCK);

  std::vector<char> buffer(1024);

  while (true)
  {
    ssize_t read_size = read(socket, buffer.data(), buffer.size());

    if (read_size <= 0)
    {
      close(socket);
      break;
    }

    printf("| 0x01 | %-15.*s |\n", (int)read_size, std::string(buffer.data(), read_size).c_str());
  }

  close(socket);
};

void Server::listen(int port)
{
  socklen_t addrlen = sizeof(_host_address);

  _host_address.sin_family = AF_INET;
  _host_address.sin_addr.s_addr = INADDR_ANY;
  _host_address.sin_port = htons(port);

  if (bind(_socket.get(), (struct sockaddr *)&_host_address, sizeof(_host_address)) < 0)
  {
    throw std::runtime_error("\nFailed to bind the address\n");
  }

  if (::listen(_socket.get(), 10) < 0)
  {
    throw std::runtime_error("\nFailed to listen on socket\n");
  }

  while (true)
  {
    int const client = accept(_socket.get(), (struct sockaddr *)&_host_address, &addrlen);

    if (client < 0)
    {
      usleep(1000);
      continue;
    }

    std::thread([this, client]
                { handle_connections(client); })
        .detach();
  }

  close(_socket.get());
}