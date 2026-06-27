<?php
class Utilities{

    public function getPaging($page, $total_rows, $records_per_page, $page_url){

        $total_pages = ceil($total_rows / $records_per_page);

        $pagination = "";
        $prev = $page - 1;
        $next = $page + 1;

        if($total_pages > 1){
            $pagination .= "<ul class='pagination'>";

            // previous page
            if($page > 1){
                $pagination .= "<li><a href='{$page_url}page={$prev}'>Previous</a></li>";
            }

            // pages
            for($i = 1; $i <= $total_pages; $i++){
                if($i == $page){
                    $pagination .= "<li class='active'><a href='{$page_url}page={$i}'>{$i}</a></li>";
                } else {
                    $pagination .= "<li><a href='{$page_url}page={$i}'>{$i}</a></li>";
                }
            }

            // next page
            if($page < $total_pages){
                $pagination .= "<li><a href='{$page_url}page={$next}'>Next</a></li>";
            }

            $pagination .= "</ul>";
        }

        return $pagination;
    }
}
?>