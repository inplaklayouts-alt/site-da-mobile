"""
Pipeline de fotos do site Mobile Expositores.

Lê as fotos originais de _originais/fotos/, gera versões otimizadas (AVIF + WebP) em
várias larguras e grava media/manifest.json com as dimensões usadas pelo build.

No computador, sem Python, o site usa a própria foto copiada em media/fotos/ (entrada "single" no
manifest). Este script troca essa entrada pelas versões AVIF/WebP em várias larguras.

Para trocar uma foto provisória por uma real:
  1. salve o arquivo em _originais/fotos/ (ex.: obra-canossa-fachada.jpg);
  2. registre a chave abaixo, em PHOTOS, com o MESMO nome usado em photos.mjs;
  3. publique (o GitHub Actions roda este script) ou rode:  python -P scripts/images.py

Uso:  python -P scripts/images.py          (gera só o que falta)
      python -P scripts/images.py --force  (refaz tudo)
"""
import json
import os
import sys

from PIL import Image, ImageOps

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, '_originais', 'fotos')
OUT = os.path.join(ROOT, 'media')
FORCE = '--force' in sys.argv

# Fotos reais: chave (a mesma de src/content/photos.mjs) -> arquivo em _originais/fotos/
# Exemplo:  'hero-obra': 'hero-obra.jpg',
PHOTOS = {
    'p-mesa-nebulizadora': 'p-mesa-nebulizadora.jpg',
    'p-vasca-base-cesto': 'p-vasca-base-cesto.jpg',
    'p-vasca-pilar': 'p-vasca-pilar.jpg',
    'p-gondola-hortifruti': 'p-gondola-hortifruti.jpg',
    'p-expositor-bananas': 'p-expositor-bananas.jpg',
    'p-hortifruti-central': 'p-hortifruti-central.jpg',
    'p-banca-central': 'p-banca-central.jpg',
    'p-expositor-flv-parede': 'p-expositor-flv-parede.jpg',
    'p-vasca-central': 'p-vasca-central.jpg',
    'p-expositor-flores': 'p-expositor-flores.jpg',
    'p-pao-autosservico': 'p-pao-autosservico.jpg',
    'p-paes-embalados': 'p-paes-embalados.jpg',
    'p-mesa-bolos': 'p-mesa-bolos.jpg',
    'p-mesa-aquecida': 'p-mesa-aquecida.jpg',
    'p-pao-cuba': 'p-pao-cuba.jpg',
    'p-pao-cuba-alto': 'p-pao-cuba-alto.jpg',
    'p-expositor-padaria': 'p-expositor-padaria.jpg',
    'p-expositor-adega': 'p-expositor-adega.jpg',
    'p-expositor-ovos': 'p-expositor-ovos.jpg',
    'p-expositor-salmourados': 'p-expositor-salmourados.jpg',
    'p-expositor-pilar': 'p-expositor-pilar.jpg',
    'p-balcao-atendimento': 'p-balcao-atendimento.jpg',
    'p-balcao-recepcao': 'p-balcao-recepcao.jpg',
    'p-balcao-cadastro': 'p-balcao-cadastro.jpg',
    'p-guarda-volumes': 'p-guarda-volumes.jpg',
    'p-confinados': 'p-confinados.jpg',
    'p-baia-trabalho': 'p-baia-trabalho.jpg',
    'p-display-deca': 'p-display-deca.jpg',
    'p-display-docol': 'p-display-docol.jpg',
    'p-display-lorenzetti': 'p-display-lorenzetti.jpg',
    'p-display-amanco': 'p-display-amanco.jpg',
    'p-display-cordon-bleu': 'p-display-cordon-bleu.jpg',
    'story-explodida': 'story-explodida.jpg',
    'story-explodida-2': 'story-explodida-2.jpg',
    'render-central': 'render-central.jpg',
    'render-escalonado': 'render-escalonado.jpg',
    'render-estrutura': 'render-estrutura.jpg',
    'render-loja': 'render-loja.jpg',
    'render-loja-alto': 'render-loja-alto.jpg',
    'real-fabrica': 'real-fabrica.jpg',
    'real-fabrica-lateral': 'real-fabrica-lateral.jpg',
    'real-portas': 'real-portas.jpg',
    'real-detalhe': 'real-detalhe.jpg',
    'real-entrega': 'real-entrega.jpg',
}

PHOTO_WIDTHS = [480, 800, 1200, 1600]

manifest_path = os.path.join(OUT, 'manifest.json')
manifest = {}
if os.path.exists(manifest_path) and not FORCE:
    with open(manifest_path, encoding='utf-8') as fh:
        manifest = json.load(fh)


def need(path):
    return FORCE or not os.path.exists(path)


def save_variants(im, folder, key, widths, quality=(78, 58)):
    """Grava key-<w>.webp e key-<w>.avif para cada largura <= largura original."""
    os.makedirs(folder, exist_ok=True)
    w0, h0 = im.size
    made = [w for w in widths if w <= w0]
    if not made or (made[-1] < w0 < widths[-1]):
        made.append(w0)
    made = sorted(set(made))
    for w in made:
        h = round(h0 * w / w0)
        r = im if w == w0 else im.resize((w, h), Image.LANCZOS)
        webp = os.path.join(folder, f'{key}-{w}.webp')
        avif = os.path.join(folder, f'{key}-{w}.avif')
        if need(webp):
            r.save(webp, 'WEBP', quality=quality[0], method=6)
        if need(avif):
            r.save(avif, 'AVIF', quality=quality[1], speed=4)
    return made


def build_photos():
    folder = os.path.join(OUT, 'fotos')
    for key, name in PHOTOS.items():
        im = ImageOps.exif_transpose(Image.open(os.path.join(SRC, name))).convert('RGB')
        if im.width > 2000:
            im = im.resize((2000, round(im.height * 2000 / im.width)), Image.LANCZOS)
        widths = save_variants(im, folder, key, PHOTO_WIDTHS)
        manifest[key] = {'dir': 'fotos', 'w': im.width, 'h': im.height, 'widths': widths}
        print('foto', key, im.size, widths)


if __name__ == '__main__':
    os.makedirs(OUT, exist_ok=True)
    build_photos()
    # Fotos que saíram de PHOTOS deixam de aparecer (voltam a ser provisórias).
    for key in [k for k, v in manifest.items() if v.get('dir') == 'fotos' and k not in PHOTOS]:
        del manifest[key]
    with open(manifest_path, 'w', encoding='utf-8') as fh:
        json.dump(manifest, fh, indent=1, ensure_ascii=False)
    print(f'manifest com {len(manifest)} fotos reais')
