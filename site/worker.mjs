// Static asset worker for the PixelF1 preview site.
export default {
  async fetch(request, env) {
    return env.ASSETS.fetch(request);
  },
};
