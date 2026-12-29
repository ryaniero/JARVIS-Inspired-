// Passes microphone audio on as 16-bit samples, 64 ms at a time.
class Mic extends AudioWorkletProcessor {
  constructor() { super(); this.block = new Int16Array(1024); this.n = 0; }
  process(inputs) {
    const ch = inputs[0][0];
    if (!ch) return true;
    for (const v of ch) {
      this.block[this.n++] = Math.max(-1, Math.min(1, v)) * 32767;
      if (this.n === this.block.length) {
        this.port.postMessage(this.block.buffer, [this.block.buffer]);
        this.block = new Int16Array(1024);
        this.n = 0;
      }
    }
    return true;
  }
}
registerProcessor("mic", Mic);
