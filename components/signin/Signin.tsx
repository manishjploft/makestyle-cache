"use client";
import { signIn } from "next-auth/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import SigninWithNumber from "./SigninWithNumber";
import VerifyOtp from "./VerifyOtp";

const Signin = ({ searchParams }: any) => {
  const [isPasswordLogin, setIsPasswordLogin] = useState(false);
  const [isOtpSent, setIsOtpSent] = useState(false);
  const [otp, setOtp] = useState(["", "", "", ""]);
  const router: any = useRouter();

  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    // Check if the router is ready and query is available
    if (searchParams?.error) {
      const { error } = searchParams;

      // Set the error message based on the query parameter
      if (error === "CredentialsSignin") {
        setErrorMessage("Feil epost eller passord");
      } else {
        setErrorMessage(error);
      }
    }
  }, [searchParams]);

  // Form validation schema using Yup
  const validationSchema = Yup.object({
    email: Yup.string()
      .email("Ugyldig e-postadresse")
      .required("E-post er påkrevd"),
    password: Yup.string()
      .min(6, "Passord må være minst 6 tegn")
      .required("Passord er påkrevd"),
  });

  // Formik setup
  const formik: any = useFormik({
    initialValues: {
      email: "",
      password: "",
    },
    validationSchema,
    onSubmit: async (values, { setSubmitting, setErrors }) => {
      setSubmitting(true);

      // Sign-in logic
      const res: any = await signIn("credentials", {
        redirect: true,
        email: values.email,
        password: values.password,
        callbackUrl: "/", // Specify your desired redirect path
      });

      if (!res?.ok) {
        setErrors({
          ...formik.errors, // Keep other field errors intact
          general:
            res.error === "CredentialsSignin"
              ? "Feil epost eller passord"
              : "Noe gikk galt.",
        });
      } else {
        // router.push("/");
        window.location.href = "/";
      }

      setSubmitting(false);
    },
  });

  const toggleLoginMethod = () => {
    if (localStorage.getItem("phone")) {
      localStorage.removeItem("phone");
    }
    setIsPasswordLogin(!isPasswordLogin);
    setIsOtpSent(false);
  };

  const handleSendCode = () => {
    setIsOtpSent(true);
    // Simulate sending OTP
    console.log("OTP sent");
  };

  const handleChangeOtp = (index: number, value: string) => {
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < otp.length - 1) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      if (nextInput) nextInput.focus();
    }
  };

  const handleConfirmOtp = () => {
    const otpCode = otp.join("");
    //console.log("Entered OTP:", otpCode);
    router.push("/");
  };

  useEffect(() => {
    if (localStorage.getItem("phone")) {
      setIsPasswordLogin(false);
      setIsOtpSent(true);
    }
  }, []);

  return (
    <div className="flex w-full flex-wrap h-full">
      <div className="w-full p-4">
        <div className="flex flex-col justify-center py-24 max-w-md mx-auto h-full">
          <h1 className="text-3xl font-bold font-heading mb-4 text-center">
            Logg inn
          </h1>
          <p className="inline-block text-gray-500 transition duration-200 mb-8 text-center">
            <span>
              Logg inn via SMS, enten du har en konto fra før eller ikke
            </span>
          </p>

          {/* {isPasswordLogin ? (
            <>
              <form onSubmit={formik.handleSubmit}>
                <label
                  className="block text-sm font-medium mb-2"
                  htmlFor="textInput1"
                >
                  Epost
                </label>
                <input
                  className={`w-full rounded-none p-4 outline-none border ${
                    formik.touched.email && formik.errors.email
                      ? "border-red-500"
                      : "border-gray-100"
                  } shadow placeholder-gray-500 focus:ring focus:ring-secondary transition duration-200 mb-4`}
                  id="textInput1"
                  type="text"
                  name="email"
                  value={formik.values.email}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  placeholder="Skriv inn epostadresse"
                />
                {formik.touched.email && formik.errors.email && (
                  <span className="text-red-500 text-sm">
                    {formik.errors.email}
                  </span>
                )}
                <label
                  className="block text-sm font-medium mb-2"
                  htmlFor="textInput2"
                >
                  Passord
                </label>
                <input
                  className={`w-full rounded-none p-4 outline-none border ${
                    formik.touched.password && formik.errors.password
                      ? "border-red-500"
                      : "border-gray-100"
                  } shadow placeholder-gray-500 focus:ring focus:ring-secondary transition duration-200 mb-4`}
                  id="textInput2"
                  type="password"
                  name="password"
                  value={formik.values.password}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  placeholder="Skriv inn passord"
                />
                {formik.touched.password && formik.errors.password && (
                  <span className="text-red-500 text-sm">
                    {formik.errors.password}
                  </span>
                )}
                <div className="mb-8 flex justify-end">
                  <Link
                    className="inline-block text-secondary hover:text-primary transition duration-200 text-sm font-semibold"
                    href="/glemt-passord"
                  >
                    Glemt Passord?
                  </Link>
                </div>
                <button
                  className="h-14 inline-flex items-center justify-center py-4 px-6 text-white font-bold font-heading rounded-none bg-primary w-full text-center border border-primary shadow hover:bg-secondary hover:text-primary focus:ring focus:ring-secondary transition duration-200 mb-8"
                  type="submit"
                  disabled={formik.isSubmitting}
                >
                  {formik.isSubmitting ? "Logger inn..." : "Logg inn"}
                </button>
                {formik.errors.general && (
                  <div className="flex justify-center items-center text-center text-red-500">
                    {formik.errors.general}
                  </div>
                )}
                {errorMessage && (
                  <div className="flex justify-center items-center text-center text-red-500">
                    {errorMessage}
                  </div>
                )}
              </form>
            </>
          ) : ( */}
            <>
              {!isOtpSent ? (
                <SigninWithNumber onSendOtp={() => setIsOtpSent(true)} />
              ) : (
                <VerifyOtp searchParams={searchParams} />
              )}
            </>
           {/* )
           } */}

          {/* Toggle Login Method */}
          {/* <button
            type="button"
            onClick={toggleLoginMethod}
            className="w-full text-center text-primary font-semibold hover:underline mt-4"
          >
            {isPasswordLogin ? "Logg inn med SMS" : "Logg inn med passord"}
          </button> */}
        </div>
      </div>
    </div>
  );
};

export default Signin;
