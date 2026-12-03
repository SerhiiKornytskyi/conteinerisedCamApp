# syntax=docker/dockerfile:1

# Debian has official armhf/arm64 images, so this builds natively on a Raspberry Pi 3
# (32-bit or 64-bit Raspberry Pi OS).
FROM debian:bookworm-slim

RUN apt-get update \
    && apt-get install -y --no-install-recommends motion curl ca-certificates \
    && rm -rf /var/lib/apt/lists/*

COPY motion.conf /etc/motion/motion.conf

# Recordings land here; compose mounts the shared "captured" folder on it.
VOLUME /var/lib/motion

# -n: stay in the foreground (no daemon), so Docker can supervise the process.
CMD ["motion", "-n", "-c", "/etc/motion/motion.conf"]
