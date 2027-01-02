/* blood_finance.h: finance that shows its work, from C and every language that
 * can call C.
 *
 * There is one function. A request goes in as JSON text, the reply comes out as
 * JSON text:
 *
 *   {"do":"emi","with":{"loan":"1000000","percent":"9","months":"12"}}
 *   {"ok":true,"do":"emi","value":"87451.48","text":"...", ...}
 *
 * {"catalog":true} gives all functions with their inputs.
 *
 * Build the shared library (needs Blood):
 *   blood build tool.exports --emit cdylib --release -o libblood_finance.so
 * (.dylib on a Mac, .dll on Windows).
 */
#ifndef BLOOD_FINANCE_H
#define BLOOD_FINANCE_H

#include <stddef.h>
#include <stdint.h>

#ifdef __cplusplus
extern "C" {
#endif

/* Answers one request.
 *
 * request, request_len: the JSON text in UTF-8. It needs no 0 at its end.
 * reply, reply_len:     room of your own for the reply. It must not overlap
 *                       the request.
 *
 * Returns the length of the whole reply in bytes. No 0 is put at its end.
 *   - At most reply_len: the reply is in your room.
 *   - More than reply_len: nothing was written. Call again with that much room.
 *     (The calculation is done again.)
 *   - 0: the library stopped inside, for example for lack of memory. There is
 *     no reply then; blood_last_trap_msg() says why.
 *
 * Several threads may call at the same time.
 */
extern uint32_t finance_run(const uint8_t *request, size_t request_len,
                            uint8_t *reply, size_t reply_len);

/* A thread of your own that will call and later end: call blood_thread_enter()
 * before its first call and blood_thread_leave() before it ends, so that the
 * library's memory for the thread is taken back. Not needed on the main thread. */
extern int32_t blood_thread_enter(void);
extern void blood_thread_leave(void);

/* What happened in the last call of this thread: 0 is fine. */
extern int32_t blood_last_trap_code(void);
extern const char *blood_last_trap_msg(void);

#ifdef __cplusplus
}
#endif

#endif /* BLOOD_FINANCE_H */
