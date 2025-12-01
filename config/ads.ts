/**
 * Ad Configuration
 *
 * Configure your Revive ad URL here.
 * Replace the placeholder URL with your actual Revive ad server URL.
 *
 * Example Revive ad URL format:
 * https://your-revive-server.com/www/delivery/afr.php?zoneid=1&cb=INSERT_RANDOM_NUMBER
 *
 * For more information on Revive Ad Server, visit:
 * https://www.revive-adserver.com/
 */

export const AD_CONFIG = {
  // Replace with your actual Revive ad URL
  reviveAdUrl: "https://revive.ainixit.com/delivery/afr.php?zoneid=10",

  // Close delay in seconds (default: 15 seconds)
  closeDelay: 5,
} as const;
