#ifndef MEMORY_STRUCT_H
#define MEMORY_STRUCT_H

typedef struct {
    double * memory;
    int rows;
    int cols;
    int depth;
    // Value last uploaded by set() for a 1-element buffer. Kernel launches read
    // this instead of copying the scalar back from the device.
    double hostScalar;
} MEMORY;

#endif
