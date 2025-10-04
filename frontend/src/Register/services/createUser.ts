import { supabase } from "../../lib/supabase";
import { NewUser } from "../../shared/types/Users";

export const createUser = async (newUser: NewUser) => {
  const { data, error } = await supabase.auth.signUp({
    email: newUser.email,
    password: newUser.password,
    options: {
      data: {
        name: newUser.name,
        last_name: newUser.lastName,
      }
    }
  });

  if (error) {
    throw new Error(error.message);
  }

  return data;
};