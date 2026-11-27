"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@heroui/react/button";
import { Form } from "@heroui/react/form";
import { Input } from "@heroui/react/input";
import { Label } from "@heroui/react/label";
import { TextField } from "@heroui/react/textfield";
import {
  ArrowRightIcon,
  EyeIcon,
  EyeOffIcon,
  GoogleIcon,
  LockIcon,
  MailIcon,
} from "@/libs/assets/icons";
import styles from "./LoginForm.module.css";

function LoginForm() {
  const [passwordVisible, setPasswordVisible] = useState(false);

  return (
    <div className={styles.root}>
      <header className={styles.header}>
        <h1>Welcome back</h1>
        <p>Sign in to continue to your workspace.</p>
      </header>
      <Form className={styles.form} onSubmit={(event) => event.preventDefault()}>
        <TextField className={styles.field}>
          <Label className={styles.label} htmlFor="login-email">
            Email address
          </Label>
          <div className={styles.inputWrap}>
            <MailIcon className={styles.inputIcon} />
            <Input
              className={styles.input}
              id="login-email"
              name="email"
              type="email"
              placeholder="you@example.com"
              autoComplete="email"
              required
            />
          </div>
        </TextField>
        <TextField className={styles.field}>
          <Label className={styles.label} htmlFor="password">
            Password
          </Label>
          <div className={styles.inputWrap}>
            <LockIcon className={styles.inputIcon} />
            <Input
              className={styles.input}
              id="password"
              name="password"
              type={passwordVisible ? "text" : "password"}
              placeholder="Enter your password"
              autoComplete="current-password"
              required
            />
            <Button
              className={styles.inputAction}
              type="button"
              onPress={() => setPasswordVisible((value) => !value)}
              aria-label={passwordVisible ? "Hide password" : "Show password"}
            >
              {passwordVisible ? <EyeOffIcon /> : <EyeIcon />}
            </Button>
          </div>
        </TextField>
        <div className={styles.formMeta}>
          <Button variant="ghost" className={styles.textButton} type="button">
            Forgot password?
          </Button>
        </div>
        <Button type="submit" className={styles.primaryButton}>
          Sign in <ArrowRightIcon size={15} />
        </Button>
      </Form>
      <div className={styles.divider} aria-hidden="true">
        <span />
        or
        <span />
      </div>
      <Button type="button" variant="ghost" className={styles.googleButton}>
        <GoogleIcon /> Continue with Google
      </Button>
      <p className={styles.switch}>
        Don&apos;t have an account? <Link href="/register">Sign up</Link>
      </p>
    </div>
  );
}

export { LoginForm };
