import sys


def is_ready(version: tuple[int, int], isolated: bool) -> bool:
    return version == (3, 12) and isolated


def main() -> int:
    version = sys.version_info[:2]
    isolated = sys.prefix != sys.base_prefix
    print(f"Python {version[0]}.{version[1]}")
    print(f"Virtual environment: {isolated}")
    ready = is_ready(version, isolated)
    print(f"Ready: {ready}")
    return 0 if ready else 1


if __name__ == "__main__":
    raise SystemExit(main())
