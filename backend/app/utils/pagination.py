from __future__ import annotations

import math


def build_pagination_meta(page: int, page_size: int, total_items: int) -> dict[str, int]:
    total_pages = max(1, math.ceil(total_items / page_size)) if page_size else 1
    return {
        'page': page,
        'pageSize': page_size,
        'totalItems': total_items,
        'totalPages': total_pages,
    }
