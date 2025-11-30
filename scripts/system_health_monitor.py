#!/usr/bin/env python3

import psutil
import os
import sys
from datetime import datetime

CPU_THRESHOLD = 80.0
MEMORY_THRESHOLD = 80.0
DISK_THRESHOLD = 80.0

LOG_FILE = 'system_health.log'

def log_alert(message):
    timestamp = datetime.now().strftime('%Y-%m-%d %H:%M:%S')
    log_message = f"[{timestamp}] ALERT: {message}\n"
    
    print(log_message.strip())
    
    try:
        with open(LOG_FILE, 'a') as f:
            f.write(log_message)
    except Exception as e:
        print(f"Error writing to log file: {e}")

def check_cpu_usage():
    cpu_percent = psutil.cpu_percent(interval=1)
    if cpu_percent > CPU_THRESHOLD:
        log_alert(f"CPU usage is {cpu_percent:.2f}% (threshold: {CPU_THRESHOLD}%)")
        return False
    return True

def check_memory_usage():
    memory = psutil.virtual_memory()
    memory_percent = memory.percent
    if memory_percent > MEMORY_THRESHOLD:
        log_alert(f"Memory usage is {memory_percent:.2f}% (threshold: {MEMORY_THRESHOLD}%)")
        return False
    return True

def check_disk_usage():
    disk = psutil.disk_usage('/')
    disk_percent = disk.percent
    if disk_percent > DISK_THRESHOLD:
        log_alert(f"Disk usage is {disk_percent:.2f}% (threshold: {DISK_THRESHOLD}%)")
        return False
    return True

def get_top_processes(count=5):
    processes = []
    for proc in psutil.process_iter(['pid', 'name', 'cpu_percent', 'memory_percent']):
        try:
            processes.append(proc.info)
        except (psutil.NoSuchProcess, psutil.AccessDenied):
            pass
    
    processes.sort(key=lambda x: x['cpu_percent'] or 0, reverse=True)
    return processes[:count]

def monitor_system_health():
    print("=" * 60)
    print("System Health Monitoring Report")
    print("=" * 60)
    print(f"Timestamp: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}\n")
    
    cpu_ok = check_cpu_usage()
    memory_ok = check_memory_usage()
    disk_ok = check_disk_usage()
    
    cpu_percent = psutil.cpu_percent(interval=1)
    memory = psutil.virtual_memory()
    disk = psutil.disk_usage('/')
    
    print(f"CPU Usage: {cpu_percent:.2f}%")
    print(f"Memory Usage: {memory.percent:.2f}% ({memory.used / (1024**3):.2f} GB / {memory.total / (1024**3):.2f} GB)")
    print(f"Disk Usage: {disk.percent:.2f}% ({disk.used / (1024**3):.2f} GB / {disk.total / (1024**3):.2f} GB)")
    
    print("\nTop 5 Processes by CPU Usage:")
    print("-" * 60)
    top_processes = get_top_processes(5)
    for proc in top_processes:
        print(f"PID: {proc['pid']:>6} | CPU: {proc['cpu_percent'] or 0:>6.2f}% | Memory: {proc['memory_percent'] or 0:>6.2f}% | Name: {proc['name']}")
    
    print("\n" + "=" * 60)
    
    if cpu_ok and memory_ok and disk_ok:
        print("System Status: HEALTHY - All metrics within thresholds")
        return 0
    else:
        print("System Status: WARNING - One or more metrics exceeded thresholds")
        return 1

if __name__ == "__main__":
    try:
        exit_code = monitor_system_health()
        sys.exit(exit_code)
    except KeyboardInterrupt:
        print("\nMonitoring interrupted by user")
        sys.exit(0)
    except Exception as e:
        log_alert(f"Error during system monitoring: {str(e)}")
        sys.exit(1)

