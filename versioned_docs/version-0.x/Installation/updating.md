---
sidebar_position: 5
---

# Updating 0.x

This guide covers updates within the 0.x release line. To continue from 0.9.x to 1.x, use the [0.x to 1.x migration guide](/docs/updating/from-0.x).

## Before updating from 0.8.x or older

:::warning
PHP 8.3 is required when updating to 0.9.x. Install the PHP 8.3 packages and extensions, make sure Composer uses PHP 8.3, and update the PHP-FPM version in your NGINX or Apache configuration.

```bash
apt -y install php8.3 php8.3-{cli,gd,mysql,pdo,mbstring,tokenizer,bcmath,xml,fpm,curl,zip}
apt -y install php8.3-intl
```
:::

## Enable maintenance mode

```bash
cd /var/www/controlpanel
sudo php artisan down
```

## Pull the new files

```bash
sudo git stash --include-untracked
sudo git fetch origin --tags
sudo git checkout 0.9.8
sudo chmod -R 755 /var/www/controlpanel
```

## Update dependencies

```bash
sudo composer install --no-dev --optimize-autoloader
```

Make sure Composer runs with PHP 8.3 when updating from 0.8.x or older.

## Update the database

```bash
sudo php artisan migrate --seed --force
```

## Clear caches

```bash
sudo php artisan view:clear
sudo php artisan config:clear
```

## Set permissions

```bash
# If using NGINX or Apache (not on CentOS):
sudo chown -R www-data:www-data /var/www/controlpanel/

# If using NGINX on CentOS:
sudo chown -R nginx:nginx /var/www/controlpanel/

# If using Apache on CentOS:
sudo chown -R apache:apache /var/www/controlpanel/
```

## Restart queue workers

```bash
sudo php artisan queue:restart
```

## Disable maintenance mode

```bash
sudo php artisan up
```
