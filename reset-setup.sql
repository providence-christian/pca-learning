-- lets the administrator (only) reset a lesson
grant delete on public.progress to authenticated;
drop policy if exists "admin resets progress" on public.progress;
create policy "admin resets progress" on public.progress
  for delete to authenticated using (public.is_admin());
