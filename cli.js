#!/usr/bin/env node
import { startStdioMcpServer } from "./lib/stdio-server.js";
startStdioMcpServer("woocommerce", "woocommerce-scraper-mcp");
