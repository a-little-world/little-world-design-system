import subprocess
import sys
import tempfile
from pathlib import Path

from combine import FONT, MONTAGE, combine_states, list_stories, output_name, title_of

ANTIALIASING_NOISE = 2


def is_unchanged(before_dir, after_dir, story):
    before = {path.name: path for path in before_dir.glob(f'{story}__*.png')}
    after = {path.name: path for path in after_dir.glob(f'{story}__*.png')}
    return before.keys() == after.keys() and all(
        is_same_image(before[name], after[name]) for name in after
    )


def is_same_image(before, after):
    if image_size(before) != image_size(after):
        return False
    result = subprocess.run(
        ['magick', 'compare', '-metric', 'AE', '-fuzz', '1%', str(before), str(after), 'null:'],
        capture_output=True, text=True,
    )
    if result.returncode > 1:
        raise RuntimeError(result.stderr)
    return float(result.stderr.split()[0]) <= ANTIALIASING_NOISE


def image_size(path):
    return subprocess.run(
        ['magick', 'identify', '-format', '%wx%h', str(path)],
        check=True, capture_output=True, text=True,
    ).stdout


def placeholder(text, output_path):
    subprocess.run(
        ['magick', '-size', '200x60', 'xc:white', '-font', FONT, '-pointsize', '14',
         '-gravity', 'center', '-annotate', '0', text, str(output_path)],
        check=True,
    )


before_dir, after_dir, output_dir = map(Path, sys.argv[1:4])
output_dir.mkdir(parents=True, exist_ok=True)
stories_before = list_stories(before_dir)

with tempfile.TemporaryDirectory() as temp_dir:
    before_image, after_image = Path(temp_dir, 'before.png'), Path(temp_dir, 'after.png')
    for story in list_stories(after_dir):
        is_new = story not in stories_before
        if not is_new and is_unchanged(before_dir, after_dir, story):
            print(f'unchanged  {title_of(story)}')
            continue

        if is_new:
            placeholder('(variant is new)', before_image)
        else:
            combine_states(before_dir, story, before_image)
        combine_states(after_dir, story, after_image)
        subprocess.run(
            [*MONTAGE, '-pointsize', '18', '-geometry', '+16+16', '-tile', '2x1',
             '-label', 'BEFORE', str(before_image), '-label', 'AFTER', str(after_image),
             '-title', title_of(story), str(output_dir / output_name(story))],
            check=True,
        )
        print(f'{"new" if is_new else "changed":9}  {title_of(story)}')
