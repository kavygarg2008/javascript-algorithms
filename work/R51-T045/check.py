import json
import os
import subprocess
import sys

def get_version(command):
    try:
        result = subprocess.check_output(command, shell=True, stderr=subprocess.STDOUT)
        return result.decode().strip()
    except Exception as e:
        return str(e)

def run_jest():
    try:
        # Run jest for the repeat test file
        result = subprocess.run(
            "npm test --silent -- src/algorithms/math/radian/__test__/degreeToRadian.repeat.test.js", 
            shell=True,
            cwd=os.getcwd(),
            capture_output=True,
            text=True,
            check=True,
        )
        return {"returncode": result.returncode, "stdout": result.stdout, "stderr": result.stderr}
    except subprocess.CalledProcessError as e:
        return {"returncode": e.returncode, "stdout": e.stdout, "stderr": e.stderr}

def main():
    cwd = os.getcwd()
    results = {
        "working_directory": cwd,
        "node_version": get_version("node --version"),
        "npm_version": get_version("npm --version"),
        "jest_version": get_version("npm list jest"),
        "jest_run": run_jest(),
    }
    os.makedirs("results", exist_ok=True)
    with open(os.path.join("results", "results.json"), "w") as f:
        json.dump(results, f, indent=2)
    # Exit with non-zero if tests failed
    if results["jest_run"]["returncode"] != 0:
        sys.exit(1)

if __name__ == "__main__":
    main()
