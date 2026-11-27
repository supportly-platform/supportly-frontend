"use client";
import { useState } from "react";
import Link from "next/link";
import { Button } from "@heroui/react/button";
import { Form } from "@heroui/react/form";
import { Input } from "@heroui/react/input";
import { Label } from "@heroui/react/label";
import { TextField } from "@heroui/react/textfield";
import {
  ArrowRightIcon,
  EyeIcon,
  GoogleIcon,
  LockIcon,
  MailIcon,
  UserIcon,
  EyeOffIcon
} from "@/libs/assets/icons";
import styles from "./RegisterForm.module.css";

function RegisterForm() {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [isConfirmPasswordVisible, setIsConfirmPasswordVisible] = useState(false);

  return (
    <div className={styles.root}>
      <header className={styles.header}>
        <h1>Create your account</h1>
        <p>Get started with smarter customer support.</p>
      </header>
      <Form className={styles.form}>
        <TextField className={styles.field}>
          <Label className={styles.label} htmlFor="register-name">
            Full name
          </Label>
          <div className={styles.inputWrap}>
            <UserIcon className={styles.inputIcon} />
            <Input
              className={styles.input}
              id="register-name"
              name="name"
              placeholder="John Doe"
              autoComplete="name"
              required
            />
          </div>
        </TextField>
        <TextField className={styles.field}>
          <Label className={styles.label} htmlFor="register-email">
            Email address
          </Label>
          <div className={styles.inputWrap}>
            <MailIcon className={styles.inputIcon} />
            <Input
              className={styles.input}
              id="register-email"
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
              type={isPasswordVisible ? 'text' : "password"}
              placeholder="Create a password"
              autoComplete="new-password"
              required
            />
            <Button
              className={styles.inputAction}
              type="button"
              aria-label="Show password"
              onPress={() => setIsPasswordVisible((value) => !value)}
            >
              {isPasswordVisible ? <EyeOffIcon /> : <EyeIcon />}
            </Button>
          </div>
        </TextField>
        <TextField className={styles.field}>
          <Label className={styles.label} htmlFor="confirm-password">
            Confirm password
          </Label>
          <div className={styles.inputWrap}>
            <LockIcon className={styles.inputIcon} />
            <Input
              className={styles.input}
              id="confirm-password"
              name="confirm-password"
              type={isConfirmPasswordVisible ? "text" : "password"}
              placeholder="Confirm your password"
              autoComplete="new-password"
              required
            />
            <Button
              className={styles.inputAction}
              type="button"
              aria-label="Show confirm password"
              onPress={() => setIsConfirmPasswordVisible((value) => !value)}
            >
              {isConfirmPasswordVisible ? <EyeOffIcon /> : <EyeIcon />}
            </Button>
          </div>
        </TextField>
        <p className={styles.legal}>
          By creating an account, you agree to our <Link href="#terms">Terms of Service</Link> and{" "}
          <Link href="#privacy">Privacy Policy</Link>.
        </p>
        <Button type="submit" className={styles.primaryButton}>
          Create account <ArrowRightIcon size={15} />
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
        Already have an account? <Link href="/login">Sign in</Link>
      </p>
    </div>
  );
}

export { RegisterForm };
