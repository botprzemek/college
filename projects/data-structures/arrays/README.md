# Arrays

## 1. Definition

- Sequential, organized space that groups fixed amount of data in contiguous memory locations (Chunk).
- Fundamental structure, especially for algorithms that require quick access to elements.
- It ensures continuity, direct and predictable access path to each element.

> This type of data structure is sometimes called ADT (Abstract Data Type) - only behavior is defined, not implementation. While they have abstract properties, they are mostly considered low-level data structures.

## 1.1. One dimensional array

Simple type of array, that consist of defined type elements only.

Pseudocode

```
Array of Integers[n] => [  1  |  2  |  3  | ... |  n  ]
Addresses               [ 0x0 | 0x1 | 0x2 | ... | n-1 ]
```

C++ Snippet

```cpp
int n = 5;
int array[n] = {1, 2, 3, 4, 5};
```

# 1.2. Multi dimensional array

Nested n-dimension arrays, that consist of another arrays themselves, with defined type elements at the bottom.

Pseudocode

```
Array[n] of Arrays[m] => [ a[m]  | b[m]  | c[m]  | d[m] |  n[m] ]
Addresses                [ 0x0*m | 0x1*m | 0x2*m | ...  | n-1*m ]
```

C++ Snippet

```cpp
int n = 2;
int m = 3;
int matrix[n][m] = {
    {1, 2, 3},
    {4, 5, 6}
};
```

## 1.3. Operations (of n sized):

- Access - **O(1)**,
- Set - **O(1)**,
- Traversal - **O(n)**,
- Search - Range **O(n log n)** - **O(n)**,
- Sorting - Range **O(n log n)** - **O(n)**,

## 1.4. Indexing

Process of getting the data at specified index, from a memory location.

## 1.5. Addressing

When computing an array, the program writes our data to it's memory.
Memory block created takes up a fixed size of the array multiplied by it's data type size,
eg. - An array of 4 integers (2 bytes) takes up excaltly 8 bytes ($4 \times 2$).

$ Address of A[i] = Starting Address + Weight(Index – Lower Bound) $

> Weight - Data type size (eg. Integer - 2 bytes)

> Lower bound - Location of the first element (mostly 0)

### Examples

Array A - Integer (5 Elements)

$ A[4] = 0x2000 + 2 * (4 - 0) $

Results in fifth element being at 0x2008 address.

$ A[4] = 0x2008 $

## 1.6. Sorting

Sorting refers to arranging data in a particular sequence. Sorting algorithms specify the way to
arrange the data in a particular order. Most common orders are in numerical or lexicographical
order.

### 1.7.1. Pros

Fast access to elements, a result of memory locality.

## 1.7.2. Cons

Fixed size (See Dynamic Array)

## 1.8. Dynamic Array

An extension of regular, fixed arrays that resizes to handle more elements.

- **Expand** - When full, capacity expands by eg. $100%$ (allocates new memory and copies elements).
- **Shrink** - When utilization drops to eg. $1/4$, size reduces by $50%$.

## 1.9. Pointers

A pointer is a variable that stores the memory address rather than its actual value.

### Memory Reference

Pointers allow direct interaction with memory locations.

### Array Decay

The name of an array decays into a pointer pointing to its first element.

$ A[] = \&\text{A[0]} $

### Pointer Arithmetic

Adding an integer $i$ to a pointer advances it $i \times \text{sizeof(data type)}$ bytes, which directly maps to array indexing formula $A[i]$.

Example

$ A[2] = *(ptr + 2) $

## 1.10 Exercise

There is a need for dynamically sized array implementation.

Your task is to create a C++ program, that inputs data from user:

1. Append item,
2. Remove item,

The array should grow/shrink depending on it's capacity and actual size.