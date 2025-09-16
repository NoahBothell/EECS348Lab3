<?php
$number = (int) $_POST['size'];
$out = '';
for ($rowNum = 1; $rowNum <= $number; $rowNum++) {
    for ($currentNum = 1; $currentNum <= $number; $currentNum++) {
        $out .= (string) ($currentNum * $rowNum);
        $out .= ' ';
    }
    $out .= '<br>';
}
echo $out;
?>