import { supabase } from "../../lib/supabase";
import { UserLogin } from "../../shared/types/Users";

export const simpleLogin = async (user: UserLogin) => {
  const { data, error } = await supabase.auth.signInWithPassword({
    email: user.email,
    password: user.password,
  });

  if (error) {
    throw new Error(error.message);
  }

  return data;
};