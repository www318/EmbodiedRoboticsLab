SHELL := /bin/bash
VENV := .venv
BIN := $(VENV)/bin
PY := PYTHONPATH="$(CURDIR)" $(BIN)/python
UV ?= uv
PYTHON_VERSION ?= 3.11

.DEFAULT_GOAL := help
.PHONY: help setup test coverage lint run demo shell benchmark soak replay clean doctor web-install web-build web-dev serve serve-fast

help:
	@echo "Embodied Robotics Lab targets:"
	@echo "  make setup      Create .venv and install pinned dependencies (uv)"
	@echo "  make test       Run the test suite (pytest)"
	@echo "  make lint       Run Ruff on the repository"
	@echo "  make run        Run one pick-and-place task (vision mode)"
	@echo "  make demo       Run the end-to-end demo with Chinese NL instruction"
	@echo "  make shell      Start the interactive robot shell (erl> prompt)"
	@echo "  make serve      Build the web console and start the FastAPI server (http://127.0.0.1:8000)"
	@echo "  make serve-fast Start the server without wall-time pacing (fast-forward tasks)"
	@echo "  make web-dev    Run the Vite dev server (proxy to 127.0.0.1:8000)")
	@echo "  make benchmark  Run fixed + random pick-and-place benchmark trials"
	@echo "  make soak       Run a 30-minute (sim time) continuous soak test"
	@echo "  make coverage   Run tests with coverage report"
	@echo "  make clean      Remove caches and temporary files (keeps .venv)"

setup:
	@command -v $(UV) >/dev/null 2>&1 || { echo "ERROR: uv is required (https://docs.astral.sh/uv/)"; exit 1; }
	$(UV) venv --python $(PYTHON_VERSION) $(VENV)
	@if ! $(UV) pip install --python $(BIN)/python -e ".[dev]"; then \
		echo "Editable install unavailable in this environment; falling back to standard wheel install."; \
		echo "Make targets prepend the source tree to PYTHONPATH, so edits are picked up live."; \
		$(UV) pip install --python $(BIN)/python \
			"numpy>=1.26,<2.3" "scipy>=1.13" "mujoco>=3.2,<3.5" "opencv-python-headless>=4.10" \
			"pyyaml>=6.0" "h5py>=3.10" "fastapi>=0.115" "uvicorn>=0.30" "websockets>=12" "pydantic>=2.7" \
			"pytest>=8.0" "pytest-cov>=5.0" "ruff>=0.6" "httpx>=0.27"; \
		$(UV) pip install --python $(BIN)/python pip setuptools wheel; \
		$(BIN)/python -m pip install --no-build-isolation --no-deps .; \
	fi
	@mkdir -p recordings experiments
	@echo "Setup complete. Activate with: source $(BIN)/activate"

test:
	$(PY) -m pytest

coverage:
	$(PY) -m pytest --cov --cov-report=term-missing

lint:
	$(BIN)/ruff check robotics simulation hardware runtime intelligence recording apps tests benchmarks

run:
	$(PY) -m apps.cli run --scene tabletop --task pick-and-place --object red_cube --target right_bin

demo:
	$(PY) -m apps.cli demo

shell:
	$(PY) -m apps.cli shell

web-install:
	cd apps/web-console && npm install

web-build:
	cd apps/web-console && (test -d node_modules || npm install) && npm run build

web-dev:
	cd apps/web-console && npm run dev

serve: web-build
	$(PY) -m apps.cli serve --host 127.0.0.1 --port 8000

serve-fast: web-build
	$(PY) -m apps.cli serve --host 127.0.0.1 --port 8000 --no-realtime

benchmark:
	$(PY) -m apps.cli benchmark --fixed-trials 20 --random-trials 100 --no-record --output experiments/benchmark_results.json

soak:
	$(PY) -m benchmarks.soak_test --duration 1800 --output experiments/soak_result.json

replay:
	$(PY) -m apps.cli replay recordings --timeline

doctor:
	$(PY) -c "import sys, numpy, scipy, mujoco, cv2, h5py; print('python', sys.version.split()[0]); print('numpy', numpy.__version__, 'scipy', scipy.__version__, 'mujoco', mujoco.__version__, 'opencv', cv2.__version__, 'h5py', h5py.__version__)"

clean:
	find . -type d -name "__pycache__" -prune -exec rm -rf {} +
	rm -rf .pytest_cache .ruff_cache .coverage htmlcov build dist *.egg-info .tmp
