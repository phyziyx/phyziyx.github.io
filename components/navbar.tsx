"use client";

import {
  Navbar as NextUINavbar,
  NavbarContent,
  NavbarBrand,
  NavbarItem,
  NavbarMenuToggle,
  NavbarMenu,
  NavbarMenuItem,
} from "@nextui-org/navbar";
import { Button } from "@nextui-org/button";
import { Link } from "@nextui-org/link";
import { link as linkStyles } from "@nextui-org/theme";
import NextLink from "next/link";
import clsx from "clsx";
import { usePathname } from "next/navigation";
import { Divider } from "@nextui-org/divider";

import { siteConfig } from "@/config/site";
import { ThemeSwitch } from "@/components/theme-switch";
import {
  GithubIcon,
  DiscordIcon,
  HeartFilledIcon,
  LinkedInLogo,
} from "@/components/icons";

export const Navbar = () => {
  const pathName = usePathname();

  return (
    <NextUINavbar maxWidth="xl" position="sticky">
      <NavbarContent className="basis-1/5 sm:basis-full" justify="start">
        <NavbarBrand as="li" className="gap-3 max-w-fit">
          <NextLink className="flex justify-start items-center gap-1" href="/">
            <p className="font-bold text-inherit">PHYZIYX</p>
          </NextLink>
        </NavbarBrand>
        <ul className="hidden lg:flex gap-4 justify-start ml-2">
          {siteConfig.navItems.map((item) => (
            <NavbarItem key={item.href} isActive={item.href === pathName}>
              <NextLink
                className={clsx(
                  linkStyles({ color: "foreground" }),
                  "data-[active=true]:text-primary data-[active=true]:font-medium"
                )}
                color="foreground"
                href={item.href}
              >
                {item.label}
              </NextLink>
            </NavbarItem>
          ))}
        </ul>
      </NavbarContent>

      <NavbarContent
        className="hidden sm:flex basis-1/5 sm:basis-full"
        justify="end"
      >
        <NavbarItem className="hidden sm:flex gap-2">
          <Button
            isIconOnly
            aria-label="LinkedIn"
            as={Link}
            href={siteConfig.links.linkedin}
            variant="light"
          >
            <LinkedInLogo className="text-default-500" />
          </Button>
          <Button
            isIconOnly
            aria-label="Github"
            as={Link}
            href={siteConfig.links.github}
            variant="light"
          >
            <GithubIcon className="text-default-500" />
          </Button>
          <Button
            isIconOnly
            aria-label="Discord"
            as={Link}
            href={siteConfig.links.discord}
            variant="light"
          >
            <DiscordIcon className="text-default-500" />
          </Button>
          {/* <Button
            isIconOnly
            aria-label="Twitter"
            as={Link}
            href={siteConfig.links.twitter}
            variant="light"
          >
            <TwitterIcon className="text-default-500" />
          </Button> */}
          <ThemeSwitch />
        </NavbarItem>
        <NavbarItem className="hidden md:flex">
          <Button
            isExternal
            as={Link}
            className="text-sm font-normal text-default-600 bg-default-100"
            href={siteConfig.links.sponsor}
            startContent={<HeartFilledIcon className="text-danger" />}
            variant="flat"
          >
            Sponsor
          </Button>
        </NavbarItem>
      </NavbarContent>

      <NavbarContent className="sm:hidden basis-1 pl-4" justify="end">
        <Link isExternal aria-label="Github" href={siteConfig.links.github}>
          <GithubIcon className="text-default-500" />
        </Link>
        <Link isExternal aria-label="LinkedIn" href={siteConfig.links.linkedin}>
          <LinkedInLogo className="text-default-500" />
        </Link>
        <ThemeSwitch />
        <NavbarMenuToggle />
      </NavbarContent>

      {/* ? "primary"
: index === siteConfig.navMenuItems.length - 1
  ? "danger"
  : "foreground" */}

      <NavbarMenu>
        <div className="mx-4 mt-2 flex flex-col gap-2">
          <NavbarMenuItem>
            <Link color="foreground" href={siteConfig.links.linkedin} size="lg">
              <LinkedInLogo className="text-default-500 mr-2" />
              LinkedIn
            </Link>
          </NavbarMenuItem>
          <NavbarMenuItem>
            <Link color="foreground" href={siteConfig.links.github} size="lg">
              <GithubIcon className="text-default-500 mr-2" />
              Github
            </Link>
          </NavbarMenuItem>
          <NavbarMenuItem>
            <Link color="foreground" href={siteConfig.links.discord} size="lg">
              <DiscordIcon className="text-default-500 mr-2" />
              Discord
            </Link>
          </NavbarMenuItem>
          {/* <NavbarMenuItem>
            <Link color="foreground" href={siteConfig.links.twitter} size="lg">
              <TwitterIcon className="text-default-500 mr-2" />
              Twitter
            </Link>
          </NavbarMenuItem> */}
          <NavbarItem>
            <Divider />
          </NavbarItem>
          {siteConfig.navItems.map((item) => (
            <NavbarMenuItem key={item.href}>
              <Link
                color={item.href === pathName ? "primary" : "foreground"}
                href={item.href}
                size="lg"
              >
                {item.label}
              </Link>
            </NavbarMenuItem>
          ))}
        </div>
      </NavbarMenu>
    </NextUINavbar>
  );
};
