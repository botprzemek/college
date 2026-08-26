# 1. Array

Sequential, organized space that groups data in contiguous memory locations.
Fundamental structure, especially for algorithms that require quick access to elements.
It ensures continuity, direct and predictable access path to each element.

## Operations (of n sized):
- Access - **O(1)**,
- Search - **O(n)**,

## Pros
Fast access to elements, a result of memory locality.

## Cons
Fixed size (See Dynamic Array)

## 1.1. Dynamic Array
An extension of regular, fixed arrays that resizes to handle more elements.

- **Expand** - When full, capacity expands by **100%** (allocates new memory and copies elements).
- **Shrink** - When utilization drops to **1/4 (25%)**, size reduces by **50%**.