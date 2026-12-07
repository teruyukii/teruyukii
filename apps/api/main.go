package main

import (
	"fmt"
	"log/slog"
	"net/http"

	"github.com/go-chi/chi/v5"
	"github.com/go-chi/chi/v5/middleware"
)

func main() {
	r := chi.NewRouter()
	r.Use(middleware.Logger)
	r.Get("/", handleHello)

	http.ListenAndServe(":3000", r)
}

func handleHello(w http.ResponseWriter, r *http.Request) {
	wc, err := w.Write([]byte("Hello API\n"))
	if err != nil {
		slog.Error("error writing response", "err", err)
		return
	}

	fmt.Println(wc)
}
