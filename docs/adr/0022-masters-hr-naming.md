# 0022 — Keep masters and HR camelCase names

`foundation` keeps `$name="masters"` (dependents reference `"masters"`, not `"foundation"`) and HR keeps camelCase `$name`s (`hrCore`, `hrLeave`, `hrAttendance`) as exceptions to the kebab-case rule.

We chose stability over consistency: renaming would churn `$dependencies` across ERP and care modules for zero runtime gain.
