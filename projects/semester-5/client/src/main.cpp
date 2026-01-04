#include "../include/net/client.h"

#define CLIENTS_AMOUNT 10

static std::string HOST = "127.0.0.1";
static int PORT = 1337;

int main()
{
    TCPClient client;

    client.connect(HOST, PORT);
    std::vector<std::string> messages = {
        "Hello from client!",
        "This is a test message.",
        "C++ networking is fun!",
        "How are you, server?",
        "Sending another message.",
        "Yet another message from client.",
        "Networking with sockets.",
        "Client-server architecture.",
        "Final message after ping."};

    while (true)
    {

        client.send(messages.at(0));

        std::string response = client.recieve();

        if (response.empty())
        {
            continue;
        }

        printf("| 0x02 | %-15.*s |\n", (int)response.size(), response.c_str());

        sleep(1);
    }

    return 0;
}