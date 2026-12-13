# Dipakai untuk deploy di Hugging Face Spaces (atau server mana pun yang menjalankan Docker).
# Hanya memakai image resmi Python (open source). Tidak ada library tambahan.
FROM python:3.12-slim

# Hugging Face menjalankan aplikasi sebagai user dengan id 1000
RUN useradd -m -u 1000 user
USER user
ENV PYTHONUNBUFFERED=1 PORT=7860
WORKDIR /home/user/app

# Salin kode (tanpa file rahasia, lihat .dockerignore). Pemilik file = user,
# supaya server bisa menulis magma_cache.json.
COPY --chown=user . .

EXPOSE 7860
# Kunci MAGMA diberikan lewat Secrets (environment variable), bukan file.
CMD ["sh", "-c", "python duel_server.py ${PORT}"]
