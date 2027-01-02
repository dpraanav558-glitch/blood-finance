/* Loads the shared library and asks it. Works on Linux, Mac and Windows.
 *
 *   cc example.c -o example            (Linux, older systems: add -ldl)
 *   ./example ./libblood_finance.so
 *   ./example ./libblood_finance.so '{"catalog":true}'
 */
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#include "blood_finance.h"

#ifdef _WIN32
#include <windows.h>
#define OPEN(path) ((void *)LoadLibraryA(path))
#define FIND(library, name) ((void *)GetProcAddress((HMODULE)(library), name))
#else
#include <dlfcn.h>
#define OPEN(path) dlopen(path, RTLD_NOW | RTLD_LOCAL)
#define FIND(library, name) dlsym(library, name)
#endif

typedef uint32_t (*finance_run_fn)(const uint8_t *, size_t, uint8_t *, size_t);

/* The reply in new memory, with a 0 at its end. NULL when there is none. */
static char *ask(finance_run_fn run, const char *request) {
    size_t room = 4096;
    for (;;) {
        char *reply = malloc(room + 1);
        if (!reply) return NULL;
        uint32_t length = run((const uint8_t *)request, strlen(request), (uint8_t *)reply, room);
        if (length > 0 && length <= room) {
            reply[length] = 0;
            return reply;
        }
        free(reply);
        if (length == 0) return NULL;
        room = length;
    }
}

int main(int argc, char **argv) {
    if (argc < 2) {
        fprintf(stderr, "usage: %s LIBRARY [REQUEST]\n", argv[0]);
        return 2;
    }
    const char *request = argc > 2 ? argv[2]
        : "{\"do\":\"emi\",\"with\":{\"loan\":\"10,00,000\",\"percent\":\"9\",\"months\":\"12\"}}";

    void *library = OPEN(argv[1]);
    if (!library) {
        fprintf(stderr, "cannot load %s\n", argv[1]);
        return 1;
    }
    /* Through a union, because C does not convert a data pointer to a function pointer. */
    union {
        void *found;
        finance_run_fn run;
    } symbol;
    symbol.found = FIND(library, "finance_run");
    if (!symbol.found) {
        fprintf(stderr, "%s has no finance_run\n", argv[1]);
        return 1;
    }
    char *reply = ask(symbol.run, request);
    if (!reply) {
        fprintf(stderr, "no reply\n");
        return 1;
    }
    puts(reply);
    free(reply);
    return 0;
}
