"use client";

import { sendEmail } from "@/lib/actions";
import { ContactFormSchema } from "@/lib/schemas";
import { zodResolver } from "@hookform/resolvers/zod";
import { PaperPlaneIcon, ReloadIcon } from "@radix-ui/react-icons";
import { SubmitHandler, useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { Button } from "./ui/Button";
import { Input } from "./ui/Input";
import { Textarea } from "./ui/Textarea";
import Link from "next/link";

type Inputs = z.infer<typeof ContactFormSchema>;

export default function ContactForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<Inputs>({
    resolver: zodResolver(ContactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  const processForm: SubmitHandler<Inputs> = async (data) => {
    const result = await sendEmail(data);

    if (result.error) {
      toast.error("Failed to send. Please try again.");
      console.error(result.error);
      return;
    }

    toast.success("Message sent successfully!");
    reset();
  };

  return (
    <form onSubmit={handleSubmit(processForm)} className="flex flex-col gap-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {/* Name */}
        <label htmlFor="name" className="flex flex-col gap-1.5 text-[15px] font-medium">
          Name
          <Input
            id="name"
            type="text"
            placeholder="Name"
            autoComplete="given-name"
            className="font-normal"
            {...register("name")}
          />
          {errors.name?.message && (
            <span className="text-sm font-normal text-red-500">{errors.name.message}</span>
          )}
        </label>

        {/* Email */}
        <label htmlFor="email" className="flex flex-col gap-1.5 text-[15px] font-medium">
          Email
          <Input
            id="email"
            type="email"
            placeholder="Email"
            autoComplete="email"
            className="font-normal"
            {...register("email")}
          />
          {errors.email?.message && (
            <span className="text-sm font-normal text-red-500">{errors.email.message}</span>
          )}
        </label>
      </div>

      {/* Message */}
      <label htmlFor="message" className="flex flex-col gap-1.5 text-[15px] font-medium">
        Message
        <Textarea
          id="message"
          rows={6}
          placeholder="Message"
          autoComplete="off"
          className="resize-y font-normal"
          {...register("message")}
        />
        {errors.message?.message && (
          <span className="text-sm font-normal text-red-500">{errors.message.message}</span>
        )}
      </label>

      <div className="mt-2">
        <Button
          type="submit"
          disabled={isSubmitting}
          className="h-12 w-full rounded-xl text-base font-semibold hover:brightness-110 disabled:opacity-50"
        >
          {isSubmitting ? (
            <div className="flex items-center">
              <span>Sending...</span>
              <ReloadIcon className="ml-2 animate-spin" />
            </div>
          ) : (
            <div className="flex items-center">
              <span>Send Message</span>
              <PaperPlaneIcon className="ml-2" />
            </div>
          )}
        </Button>

        <p className="mt-4 text-xs text-muted-foreground">
          By submitting this form, I agree to the{" "}
          <Link href="/privacy" className="link font-semibold">
            privacy policy
          </Link>
          .
        </p>
      </div>
    </form>
  );
}
