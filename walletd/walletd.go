package walletd

import (
	"embed"
	"io/fs"
	"net/http"

	"go.sia.tech/web/internal/nextjs"
)

// assets holds the exported UI only in tagged versions of this module. On main
// it holds a placeholder, so Handler panics there.
//
//go:embed all:assets/*
var assets embed.FS

// Handler returns an http.Handler that serves the walletd UI.
func Handler() http.Handler {
	assetFS, err := fs.Sub(assets, "assets")
	if err != nil {
		panic(err)
	}
	router, err := nextjs.NewRouter(assetFS.(fs.ReadDirFS))
	if err != nil {
		panic(err)
	}
	return router
}
