#include <stdio.h>
#include <stdlib.h>

int main()
{
    const int LENGTH = 5;
    int* array = (int*) malloc(LENGTH * sizeof(int)); 
    
    for (int i = 0; i < LENGTH; i++) {
        array[i] = i + 1;
    }
    
    for (int i = 0; i < LENGTH; i++) {
        printf("%d\n", array[i]);
    }

    free(array);

    return 0;
}