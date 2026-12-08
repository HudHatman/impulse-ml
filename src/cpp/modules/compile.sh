#!/bin/bash

g++ -c -fPIC -O3 -march=native -ffast-math -fopenmp -lopenblas -lpthread -lgomp -I/usr/local/include algebra.cpp -I/usr/include/node -rdynamic -o algebra.o
g++ -c -fPIC -O3 -march=native -ffast-math -fopenmp -I/usr/local/include algebra_fast.cpp -I/usr/include/node -o algebra_fast.o
g++ -shared -O3 -fopenmp -lpthread -lgomp algebra.o algebra_fast.o -o algebra.so -lopenblas

g++ -c -fPIC -O3 -march=native -ffast-math -fopenmp -lopenblas -lpthread -lgomp -I/usr/local/include matrix.cpp -I/usr/include/node -rdynamic -o matrix.o
g++ -shared -O3 -fopenmp -lpthread -lgomp matrix.o -o matrix.so -lopenblas
