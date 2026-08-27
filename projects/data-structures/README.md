# Array

## 1. Definition

Sequential, organized space that groups data in contiguous memory locations.
Fundamental structure, especially for algorithms that require quick access to elements.
It ensures continuity, direct and predictable access path to each element.

> This type of data structure is sometimes called ADT (Abstract Data Type) - only behavior is defined, not implementation. While they have abstract properties, they are mostly considered low-level data structures.

## 1.1. One dimensional array

Simple type of array, that consist of defined type elements only.

# 1.2. Multi dimensional array

Nested n-dimension arrays, that consist of another arrays themselves, with defined type elements at the bottom.

## 1.3. Operations (of n sized):

- Access - **O(1)**,
- Insertion at index - **O(1)**,
- Deletion at index - **O(1)**,
- Traversal - **O(n)**,
- Search - Range **O(n log n)** - **O(n)**,
- Sorting - Range **O(n log n)** - **O(n)**,

## 1.4. Indexing

Process of getting the data at specified index, from a memory location.

## 1.5. Addressing

When computing an array, the program writes our data to it's memory.
Memory block created takes up a fixed size of the array multiplied by it's data type size,
eg. - An array of 4 integers (2 bytes) takes up excaltly 8 bytes (4 x 2).

$ Address of A[i] = Starting Address + Weight(Index – Lower Bound) $

> Weight - Data type size (eg. Integer - 2 bytes)

> Lower bound - Location of the first element (mostly 0)

Examples

Array A - Integer (5 Elements)

$ A[4] = 2000 + 2 * (4 - 0) $

Results in fifth element being at 2008 address.

$ A[4] = 2008 $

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

- **Expand** - When full, capacity expands by **100%** (allocates new memory and copies elements).
- **Shrink** - When utilization drops to **1/4 (25%)**, size reduces by **50%**.
