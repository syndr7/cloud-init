# Autoinstall Ubuntu Server

## Summary

- Automatically picks the biggest disk to install to
- Creates a user for me and adds gh ssh keys to log in
- Updates and upgrades apt packages

## Upstream Documentation

- [Canonical Subiquity Autoinstall](https://canonical-subiquity.readthedocs-hosted.com/en/latest/intro-to-autoinstall.html)
- [Cloud-Init Documentation](https://cloudinit.readthedocs.io/en/latest/index.html)
- [Nocloud Datasource](https://cloudinit.readthedocs.io/en/latest/reference/datasources/nocloud.html)

## Usage

### Provide Files

Build and run this project with:

```
npm run build
npm run start
```

A web service should start running where you can request the 3 cloud-init files.


At the time of writing, I'm hosting my own instance at '[https://syndr.dev/cloud-init/](https://syndr.dev/cloud-init/)'

### Setup Webserver Discovery

Add this line to the kernel command line or smbios:

```
ds=nocloud;s=http(s)://<address_of_webserver>/<hostname>
```

_Note: if using GRUB, escape the semicolon:_

```
ds=nocloud\;s=http(s)://<address_of_webserver>/<hostname>
```

Mine looks like:

```
ds=nocloud\;s=https://syndr.dev/cloud-init/ubuntu/server/web-server-01
```

If a zero-touch installation is desired, an additional parameter `autoinstall` can be specified.
Otherwise, you will be prompted before installation commences.

_(See the Arch Wiki [Kernel Parameters](https://wiki.archlinux.org/title/Kernel_parameters) Page)_

### Finalization

If all goes well, the install should commence without the installer gui appearing. You will
be able to log in to the user specified in the user-data file once cloud-init is finished.

## Supported Routes

At the time of writing, only ubuntu server is configured:

```
GET /ubuntu/server/:hostname/user-data
GET /ubuntu/server/:hostname/vendor-data
GET /ubuntu/server/:hostname/meta-data
```
