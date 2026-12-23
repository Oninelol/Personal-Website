"""Generate the decorative circuit SVGs served by the static site."""

from math import hypot
from pathlib import Path
from random import Random


ASSETS = Path(__file__).resolve().parents[1] / "assets"
LEFT_SEED = 27493
RIGHT_SEED = 86117
CHIP_SEED = 53951
TRACE_COLOR = "#8497B2"


def terminal_trace(points, rng):
    """End a trace at the rim of its filled pad or hollow via."""
    x, y = points[-1]
    prev_x, prev_y = points[-2]
    radius = rng.choice((2.6, 3.2, 3.8))
    length = hypot(x - prev_x, y - prev_y)
    end_x = x - (x - prev_x) * radius / length
    end_y = y - (y - prev_y) * radius / length
    vertices = " ".join(f"{px},{py}" for px, py in points[:-1])
    fill = "currentColor" if rng.random() < 0.55 else "none"
    weight = rng.choice((1.25, 1.45, 1.65))
    opacity = rng.choice((0.66, 0.78, 0.9, 1))
    return [
        f'<g opacity="{opacity}" stroke-width="{weight}">',
        f'  <polyline points="{vertices} {end_x:.2f},{end_y:.2f}"/>',
        f'  <circle cx="{x}" cy="{y}" r="{radius}" fill="{fill}"/>',
        '</g>',
    ]


def fan(rng, half, angle, pin_count, reach, split):
    # In local coordinates, x is distance out from the package and y is the pin
    # offset. Rotating the fan gives the top and bottom pins vertical main runs.
    outer = pin_count // 2
    pitch = half // (outer + 1)
    branch_lane = rng.choice((-outer, outer)) if split else None
    art = [f'<g transform="rotate({angle}) translate({half} 0)">']
    for lane in range(-outer, outer + 1):
        offset = lane * pitch
        direction = -1 if lane < 0 else 1
        # Outside lanes peel away first, leaving room for the inner doglegs.
        lead = 21 - abs(lane) * 4 + rng.randint(0, 3)
        spread = abs(lane) * 8
        points = [(0, offset)]
        bend_y = offset + direction * spread
        if spread:
            points.extend(((lead, offset), (lead + spread, bend_y)))

        end = rng.randint(reach - 45, reach)
        if lane == branch_lane:
            tap = lead + spread + rng.randint(13, 20)
            bevel = rng.randint(9, 14)
            fork_x = tap + bevel
            fork_y = bend_y + direction * bevel
            spur = [(tap, bend_y), (fork_x, fork_y),
                    (fork_x, fork_y + direction * rng.randint(17, 31))]
            art.extend(terminal_trace(spur, rng))
            art.append(f'<circle cx="{tap}" cy="{bend_y}" r="2" fill="currentColor"/>')
            end = max(end, tap + 26)
        elif abs(lane) == outer and rng.random() < 0.7:
            # A chamfer links the main run to a longer perpendicular leg.
            turn = end - rng.randint(19, 27)
            bevel = rng.randint(9, 13)
            points.extend(((turn, bend_y), (turn + bevel, bend_y + direction * bevel)))
            end = turn + bevel
            bend_y += direction * (bevel + rng.randint(19, 32))
        elif 0 < abs(lane) < outer and rng.random() < 0.5:
            jog = rng.randint(5, 8)
            start = end - rng.randint(18, 24)
            points.extend(((start, bend_y), (start + jog, bend_y + direction * jog)))
            bend_y += direction * jog

        points.append((end, bend_y))
        art.extend(terminal_trace(points, rng))
    art.append('</g>')
    return art


def chip(rng, x, y, half, sides):
    art = [f'<g transform="translate({x} {y})">']
    for angle, pins, reach, split in sides:
        art.extend(fan(rng, half, angle, pins, reach, split))
    art.extend([
        f'<rect x="{-half}" y="{-half}" width="{2 * half}" height="{2 * half}"',
        '  rx="7" fill="currentColor" fill-opacity=".42" stroke-opacity=".85" stroke-width="1.6"/>',
        f'<circle cx="{half - 10}" cy="{10 - half}" r="2.5" fill="currentColor" opacity=".72"/>',
        '</g>',
    ])
    return art


def write_svg(name, width, height, art):
    svg = [
        f'<svg xmlns="http://www.w3.org/2000/svg" width="{width}" height="{height}"',
        f'  viewBox="0 0 {width} {height}" color="{TRACE_COLOR}">',
        '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">',
        *art,
        '</g>',
        '</svg>',
    ]
    (ASSETS / f"circuit-{name}.svg").write_text("\n".join(svg) + "\n", encoding="utf-8")


def main():
    left = Random(LEFT_SEED)
    right = Random(RIGHT_SEED)
    center = Random(CHIP_SEED)
    # Each side has an exposed package and a smaller fan routed in from offscreen.
    left_art = chip(left, 16, 215, 36, [
        (0, 7, 156, True), (90, 5, 140, True), (270, 5, 117, False),
    ])
    left_art += chip(left, -39, 665, 34, [(0, 5, 151, True)])
    write_svg("left", 262, 920, left_art)

    right_art = ['<g transform="translate(262 0) scale(-1 1)">']
    right_art += chip(right, -37, 143, 34, [(0, 5, 135, True)])
    right_art += chip(right, 23, 452, 38, [
        (0, 7, 165, True), (90, 5, 126, False), (270, 5, 139, True),
    ])
    right_art += chip(right, -42, 771, 34, [(0, 5, 129, True)])
    write_svg("right", 262, 920, right_art + ['</g>'])

    center_art = chip(center, 188, 188, 39, [
        (0, 7, 137, True), (90, 7, 131, False),
        (180, 7, 132, True), (270, 7, 138, False),
    ])
    write_svg("chip", 376, 376, center_art)


if __name__ == "__main__":
    main()
