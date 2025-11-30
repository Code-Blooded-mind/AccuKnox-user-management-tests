# System Scripts

This directory contains utility scripts for system monitoring and log analysis.

## System Health Monitoring Script

**File**: `system_health_monitor.py`

Monitors CPU usage, memory usage, disk space, and running processes on a Linux system. Alerts are generated when thresholds are exceeded.

### Features:
- Monitors CPU usage (threshold: 80%)
- Monitors memory usage (threshold: 80%)
- Monitors disk space (threshold: 80%)
- Lists top 5 processes by CPU usage
- Logs alerts to `system_health.log` file

### Usage:
```bash
python3 system_health_monitor.py
```

### Requirements:
```bash
pip install psutil
```

### Configuration:
Edit the threshold constants at the top of the script:
- `CPU_THRESHOLD = 80.0`
- `MEMORY_THRESHOLD = 80.0`
- `DISK_THRESHOLD = 80.0`

## Log File Analyzer Script

**File**: `log_file_analyzer.py`

Analyzes web server logs (Apache, Nginx, etc.) and provides metrics on:
- Number of 404 errors
- Most requested pages
- IP addresses with the most requests
- HTTP status code distribution

### Usage:
```bash
python3 log_file_analyzer.py <log_file_path>
```

### Example:
```bash
python3 log_file_analyzer.py /var/log/apache2/access.log
```

### Output:
The script generates a comprehensive report showing:
- Total number of requests
- Count of 404 errors
- Top 10 most requested pages
- Top 10 IP addresses by request count
- Distribution of HTTP status codes

### Supported Log Formats:
The script supports common web server log formats including:
- Apache Common Log Format
- Apache Combined Log Format
- Nginx log format

