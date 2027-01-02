/* A check for test.sh: linked against the library, four threads ask many times
 * and every reply must be the same. The memory of the process must not grow. */
#include <pthread.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <sys/resource.h>

#include "blood_finance.h"

static const char REQUEST[] = "{\"do\":\"emi\",\"with\":[\"1000000\",\"9\",\"12\"]}";
static uint8_t expected[1 << 16];
static uint32_t expected_len;

static void *work(void *arg) {
    int times = *(int *)arg;
    uint8_t reply[1 << 16];
    blood_thread_enter();
    for (int i = 0; i < times; i++) {
        uint32_t n = finance_run((const uint8_t *)REQUEST, sizeof REQUEST - 1, reply, sizeof reply);
        if (n != expected_len || memcmp(reply, expected, n) != 0) {
            fprintf(stderr, "another reply in a thread: length %u, trap %d\n", n, blood_last_trap_code());
            exit(1);
        }
    }
    blood_thread_leave();
    return NULL;
}

static long peak_kb(void) {
    struct rusage use;
    getrusage(RUSAGE_SELF, &use);
#ifdef __APPLE__
    return use.ru_maxrss / 1024;
#else
    return use.ru_maxrss;
#endif
}

static void round_of(int times) {
    pthread_t threads[4];
    for (int i = 0; i < 4; i++) pthread_create(&threads[i], NULL, work, &times);
    for (int i = 0; i < 4; i++) pthread_join(threads[i], NULL);
}

int main(void) {
    expected_len = finance_run((const uint8_t *)REQUEST, sizeof REQUEST - 1, expected, sizeof expected);
    if (expected_len == 0 || expected_len > sizeof expected) return 1;
    /* Room that is too small: the length comes back and nothing is written. */
    uint8_t little[8] = {0};
    if (finance_run((const uint8_t *)REQUEST, sizeof REQUEST - 1, little, sizeof little) != expected_len || little[0]) return 1;
    for (int i = 0; i < 20; i++) round_of(100);
    long before = peak_kb();
    for (int i = 0; i < 100; i++) round_of(100);
    long after = peak_kb();
    printf("threads: 48,000 calls, all the same; memory %ld KB, then %ld KB\n", before, after);
    return after - before < 20000 ? 0 : 1;
}
