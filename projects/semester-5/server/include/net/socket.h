#include <sys/socket.h>
#include <unistd.h>
#include <stdexcept>

#define SOCKET_PROTOCOL 0
#define SOCKET_ERROR -1

enum SocketType
{
  TCP = SOCK_STREAM,
  UDP = SOCK_DGRAM
};

class Socket
{
public:
  Socket(SocketType socket_type);
  ~Socket();

  Socket(const Socket &) = delete;
  Socket &operator=(const Socket &) = delete;

  Socket(Socket &&other) noexcept : _descriptor(other._descriptor)
  {
    other._descriptor = SOCKET_ERROR;
  }

  Socket &operator=(Socket &&other) noexcept
  {
    if (this == &other)
    {
      return *this;
    }

    if (_descriptor != SOCKET_ERROR)
    {
      close(_descriptor);
    }

    _descriptor = other._descriptor;
    other._descriptor = SOCKET_ERROR;

    return *this;
  }

  int get() const noexcept
  {
    return _descriptor;
  }

private:
  int _descriptor{SOCKET_ERROR};
};